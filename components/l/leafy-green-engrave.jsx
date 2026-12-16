import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/u7q8gkbum.css';
import '../../css/i/ifwsrc6-c.css';
import '../../css/i/ipuahibok.css';
import '../../css/e/e-qu1kb5a.css';
import '../../css/f/f6axr4b9i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="u7q8gkbum wm-k"/><path class="ifwsrc6-c wm-a"/><path class="ipuahibok wm-shadow"/><path class="e-qu1kb5a wm-k"/><path class="f6axr4b9i wm-a"/></g>`,
		"fallback": "withicons:leafy-green-engrave",
	});
}

export default Component;
