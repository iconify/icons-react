import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/n/n_u097byu.css';
import '../../css/y/ymjulj-2o.css';
import '../../css/y/ynv408bht.css';
import '../../css/l/l4_md1bob.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="n_u097byu"/><path class="wm-shine ymjulj-2o"/><path class="wm-k ynv408bht"/><path class="l4_md1bob wm-a"/><path class="rh9qoibkn wm-deco"/></g>`,
		"fallback": "withicons-kawaii:hand-helping",
	});
}

export default Component;
