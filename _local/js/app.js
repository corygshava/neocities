// stuff


// default runners
window['inform_not_ready'] = () => {
	alert_warning('feature not ready yet');
}

window['start_running'] = () => {
	init_dials();
	init_uis();
	init_anims();
	play_anims();
}

function init_dials() {
	dial_1 = new dials1('#mydial_1');
}

callOnLoad.push({act: setup_uimode});
callOnLoad.push({act: start_running});

// code for the dials
