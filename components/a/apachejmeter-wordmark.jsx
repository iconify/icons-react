import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/irr61h__m.css';
import '../../css/d/d0arzbbir.css';
import '../../css/g/gei6d5boq.css';
import '../../css/x/xc3o3npbr.css';
import '../../css/h/hgjoqxj1e.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="irr61h__m"/><path class="d0arzbbir"/><path class="gei6d5boq"/><path class="xc3o3npbr"/><path class="hgjoqxj1e"/>`,
		"fallback": "devicon:apachejmeter-wordmark",
	});
}

export default Component;
