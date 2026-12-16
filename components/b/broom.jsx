import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/a/aoxplkb_u.css';
import '../../css/e/e3c4zkvki.css';
import '../../css/h/hbyf-7zcl.css';
import '../../css/b/brxay0buy.css';
import '../../css/y/yrldl94ch.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="aoxplkb_u"/><path class="e3c4zkvki wm-shine"/><path class="hbyf-7zcl wm-k"/><path class="brxay0buy wm-a"/><path class="wm-deco yrldl94ch"/></g>`,
		"fallback": "withicons-kawaii:broom",
	});
}

export default Component;
