import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/v/vsfpqq99q.css';
import '../../css/r/ra_ajbb9y.css';
import '../../css/z/zj-6almnk.css';
import '../../css/g/gjot33uql.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="vsfpqq99q"/><path class="ra_ajbb9y wm-shine"/><path class="wm-k zj-6almnk"/><path class="gjot33uql wm-a"/><path class="rh9qoibkn wm-deco"/></g>`,
		"fallback": "withicons-kawaii:snail",
	});
}

export default Component;
