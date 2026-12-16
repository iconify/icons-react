import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/w/w8hhkbc3v.css';
import '../../css/b/bd0o7sbeb.css';
import '../../css/x/x3c-e7e6o.css';
import '../../css/x/xd2ijmb4k.css';
import '../../css/x/x7q-0h59l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="w8hhkbc3v wm-k"/><path class="bd0o7sbeb wm-a"/><path class="wm-shadow x3c-e7e6o"/><path class="wm-k xd2ijmb4k"/><path class="wm-a x7q-0h59l"/></g>`,
		"fallback": "withicons:list-video-engrave",
	});
}

export default Component;
