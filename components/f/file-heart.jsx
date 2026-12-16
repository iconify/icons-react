import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/z/zk3jnqz3o.css';
import '../../css/n/nl18hkb6l.css';
import '../../css/j/j0pz0qboe.css';
import '../../css/r/rbm41o1un.css';
import '../../css/l/lmzansbzt.css';
import '../../css/e/e78k15v9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="zk3jnqz3o"/><path class="nl18hkb6l"/><path class="j0pz0qboe wm-shine"/><path class="rbm41o1un wm-k"/><path class="lmzansbzt wm-a"/><path class="e78k15v9f wm-deco"/></g>`,
		"fallback": "withicons-kawaii:file-heart",
	});
}

export default Component;
