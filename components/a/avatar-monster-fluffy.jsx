import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s2fuwfarf.css';
import '../../css/h/hjl8bzbsr.css';
import '../../css/e/e5k2rnxbh.css';
import '../../css/e/eigkn_6xy.css';
import '../../css/y/yz0zhscie.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s2fuwfarf wm-k"/><path class="hjl8bzbsr wm-k"/><path class="e5k2rnxbh wm-k"/><path class="eigkn_6xy wm-a"/><path class="wm-a yz0zhscie"/>`,
		"fallback": "withicons-bauhaus:avatar-monster-fluffy",
	});
}

export default Component;
