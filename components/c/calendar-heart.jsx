import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/i/iww45wbpv.css';
import '../../css/t/t8sucxblu.css';
import '../../css/b/b7mp4gbvd.css';
import '../../css/c/ctk3tkcop.css';
import '../../css/w/wb-dt8b4r.css';
import '../../css/x/xc_je6bwo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="iww45wbpv"/><path class="t8sucxblu"/><path class="b7mp4gbvd wm-shine"/><path class="ctk3tkcop wm-k"/><path class="wb-dt8b4r wm-a"/><path class="wm-deco xc_je6bwo"/></g>`,
		"fallback": "withicons-kawaii:calendar-heart",
	});
}

export default Component;
