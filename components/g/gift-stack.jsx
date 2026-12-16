import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/r/rg-6mqbtj.css';
import '../../css/o/og7yg261t.css';
import '../../css/b/b_dodfb8j.css';
import '../../css/m/m70qiqbzm.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="rg-6mqbtj"/><path class="og7yg261t wm-shine"/><path class="b_dodfb8j wm-k"/><path class="m70qiqbzm wm-a"/><path class="rh9qoibkn wm-deco"/></g>`,
		"fallback": "withicons-kawaii:gift-stack",
	});
}

export default Component;
