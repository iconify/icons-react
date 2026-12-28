import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ezsptdgqi.css';
import '../../css/p/pkm4lv0ip.css';
import '../../css/k/kftombb0r.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<defs><linearGradient id="SVGX4rEZcNM" x1="113.81" x2="17.6" y1="23.93" y2="111.31" gradientUnits="userSpaceOnUse"><stop offset="0" class="ezsptdgqi"/><stop offset="1" class="pkm4lv0ip"/></linearGradient></defs><path fill="url(#SVGX4rEZcNM)" class="kftombb0r"/>`,
		"fallback": "devicon:teal",
	});
}

export default Component;
