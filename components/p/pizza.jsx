import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/v/v0dlvtb_a.css';
import '../../css/b/b097z9boh.css';
import '../../css/c/cm-i9_b0b.css';
import '../../css/d/djly9ac2z.css';
import '../../css/s/s1vtn9bnk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="v0dlvtb_a"/><path class="b097z9boh wm-shine"/><path class="cm-i9_b0b wm-k"/><path class="djly9ac2z wm-a"/><path class="s1vtn9bnk wm-deco"/></g>`,
		"fallback": "withicons-kawaii:pizza",
	});
}

export default Component;
