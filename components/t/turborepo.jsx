import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sra0q8q0u.css';
import '../../css/y/y5fb0lpcu.css';
import '../../css/o/ojj18acah.css';
import '../../css/r/ryqhdab1k.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sra0q8q0u"/><linearGradient id="SVGETBmWbpv" x1="279.8" x2="28" y1="36.2" y2="288" gradientUnits="userSpaceOnUse"><stop offset="0" class="y5fb0lpcu"/><stop offset="1" class="ojj18acah"/></linearGradient><path fill="url(#SVGETBmWbpv)" class="ryqhdab1k"/>`,
		"fallback": "selfhst:turborepo",
	});
}

export default Component;
