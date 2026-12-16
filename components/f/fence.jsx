import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/h/ht7bm3bto.css';
import '../../css/h/hgwp7mb5v.css';
import '../../css/b/befzdicyt.css';
import '../../css/x/xg7ffsfbx.css';
import '../../css/z/z99-odbir.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ht7bm3bto"/><path class="hgwp7mb5v wm-shine"/><path class="befzdicyt wm-k"/><path class="wm-a xg7ffsfbx"/><path class="wm-deco z99-odbir"/></g>`,
		"fallback": "withicons-kawaii:fence",
	});
}

export default Component;
