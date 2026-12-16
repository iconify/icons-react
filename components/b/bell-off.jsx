import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/a/a9chfzbgq.css';
import '../../css/v/vt88urk9c.css';
import '../../css/c/c6vn6sbll.css';
import '../../css/x/xjjkay59b.css';
import '../../css/j/jxbnhnb6d.css';
import '../../css/k/klzcy0ogc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="a9chfzbgq"/><path class="vt88urk9c wm-shine"/><path class="c6vn6sbll wm-k"/><path class="wm-a xjjkay59b"/><path class="jxbnhnb6d wm-s"/><path class="klzcy0ogc wm-deco"/></g>`,
		"fallback": "withicons-kawaii:bell-off",
	});
}

export default Component;
