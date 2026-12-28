import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/brbf7obdx.css';
import '../../css/i/iohm7z9kg.css';
import '../../css/z/zxq6ee-cb.css';
import '../../css/z/z-wmy2x9z.css';
import '../../css/i/iuotg8b-l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<defs><linearGradient id="SVGQBy1NRoG" x1="5.302" x2="20.44" y1="19.216" y2="19.216" gradientUnits="userSpaceOnUse"><stop offset="0" class="brbf7obdx"/><stop offset=".8" class="iohm7z9kg"/></linearGradient></defs><path class="zxq6ee-cb"/><path fill="url(#SVGQBy1NRoG)" class="z-wmy2x9z"/><path class="iuotg8b-l"/>`,
		"fallback": "thesvg-color:google-contacts-2026",
	});
}

export default Component;
