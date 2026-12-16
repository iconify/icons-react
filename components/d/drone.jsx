import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/d/dtesxbj3y.css';
import '../../css/a/amlmg7b2n.css';
import '../../css/q/q3xntpbtu.css';
import '../../css/q/qokhgub3b.css';
import '../../css/b/bdpbitgje.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="dtesxbj3y"/><path class="amlmg7b2n"/><path class="q3xntpbtu wm-shine"/><path class="qokhgub3b wm-k"/><path class="bdpbitgje wm-a"/></g>`,
		"fallback": "withicons-kawaii:drone",
	});
}

export default Component;
