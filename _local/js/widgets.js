// code for the dials
	window['dials_data'] = {};
	window['dials_inters'] = {};

	class dials{
		static family = [];
		uis = {};

		// runtime props
		alive = true;
		my_inter = undefined;
		intertime = 500;

		constructor(sel='.dial_1'){
			dials.family.push(this);

			let uis = {};
			let dial1 = document.querySelector(sel);
			
			uis.progress = dial1.querySelector('[data-subrole="time_progressor"]');
			uis.timeicon = dial1.querySelector('[data-role="daytime_icon"]');
			uis.percent = dial1.querySelector('[data-subrole="percentage"]');
			uis.timeguy = dial1.querySelector('[data-subrole="time"]');

			this.uis = uis;
			this.alive = true;

			this.start_heartbeat();
		}

		start_heartbeat = () => {
			if(this.my_timeout != undefined){
				clearInterval(this.my_inter);
			}

			this.my_inter = setInterval(() => {
				this.heartbeat()
			}, this.intertime);
		}

		stop_heartbeat = () => {
			if(this.my_inter != undefined){
				clearInterval(this.my_inter);
			}
		}

		revive = () => {
			this.start_heartbeat();
		}

        // utils
            trs = (str) => {
                return str.toString().padStart(2,'0')
            }
            mektime = (date) => {
                let hrs = date.getHours();
                let min = date.getMinutes();
                let sec = date.getSeconds();
                let suf = hrs > 12 ? 'PM' : 'AM';

                let fin = [];
                let out = '';
                const trs = (str) => {
                    return str.toString().padStart(2,'0')
                }

                hrs = hrs == 12 ? hrs : hrs % 12;
                fin.push(hrs);
                fin.push(min);
                fin.push(sec);
                // fin.push(suf);

                out = fin.map(d => {return trs(d)}).join(":") + ` ${suf}`;
                return out;
            }
            getdayprog = (tym) => {
                let min = 0;
                let max = 0;
                let hrs = 0;

                let now = tym;
                let nowt = now.getTime();
                hrs = nowt;
                let dadate = new Date((now).toLocaleDateString());
                let startt = dadate.getTime();
                let endt = new Date(new Date(dadate).getTime() + (24*60*60*1000)).getTime();

                let dwn_mul = (this.tym_dawn * 3600000);
                let dsk_mul = (this.tym_dusk * 3600000);
                let dawn = startt + dwn_mul;
                let dusk = startt + dsk_mul;
                let res = 0;

                // between 19 and 6
                if(hrs > dawn && hrs < dusk){
                    max = dusk;
                    min = dawn;

                    res = reverseLerp(min,max,hrs);
                } else {
                    min = dusk;
                    max = endt + dwn_mul;

                    if(hrs < dusk) {
                        hrs += (23 * 3600000);
                    }

                    res = reverseLerp(min, max, hrs);
                }

                return res;
            }

            is_night = (hrs) => {
                let dawn = this.tym_dawn;
                let dusk = this.tym_dusk;

                return !(hrs > dawn && hrs < dusk);
            }
	}

	class dials1 extends dials{
		// static siblings = [];

		// dial specific runtime
			dials_max = 640;
			dials_maxamt = 480;
            tym_dusk = 19;
            tym_dawn = 6;

			progress = 0;
            tmp_var = 0;

		constructor(sel){
			super(sel);
			this.source = "dials1";
		}

		heartbeat = () => {
			let uis = this.uis;

			let now = new Date();
            // let ref = new Date();
			let hrs = now.getHours();

            // hrs = this.tmp_var;
			let timeht = this.mektime(now);
			let progress = this.progress;
			// progress = hrs / 24;
            let nowt = now.getTime();
            let dadate = new Date((now).toLocaleDateString());
            let startt = dadate.getTime();
            let endt = new Date(new Date(dadate).getTime() + (24*60*60*1000)).getTime();
            progress = reverseLerp(startt, endt, nowt);

            let new_prog = this.getdayprog(now);
			let perc = progress * 100;

            let n_perc = new_prog * 100;
			let prg = progress * this.dials_maxamt;
			prg = new_prog * this.dials_maxamt;

            let is_night = this.is_night(hrs);
            let nht = is_night ? 'nightgrad' : 'maingrad';
            let iconht = is_night ? 'fa-moon w3-text-blue' : 'fa-sun w3-text-yellow';
            let strokeht = `url(#${nht})`;

			uis.timeguy.innerHTML = timeht;
			uis.progress.style.strokeDasharray = `${prg} ${this.dials_max}`;
			uis.progress.style.stroke = strokeht;
			uis.percent.innerHTML = `${Math.floor(100 - perc)}%`;
            uis.timeicon.className = `fa ${iconht}`;
		}
	}
