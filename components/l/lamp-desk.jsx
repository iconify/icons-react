import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/a/avllke91y.css';
import '../../css/j/jjlg0ixre.css';
import '../../css/t/twmuwmb9m.css';
import '../../css/v/v67b6sb3s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="avllke91y"/><path class="jjlg0ixre wm-shine"/><path class="twmuwmb9m"/><path class="v67b6sb3s wm-deco"/></g>`,
		"fallback": "withicons-kawaii:lamp-desk",
	});
}

export default Component;
