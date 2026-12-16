import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/c/c2-vhivfe.css';
import '../../css/s/suuy49b0w.css';
import '../../css/f/fm0py_zxv.css';
import '../../css/a/a2zlrsa9y.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="c2-vhivfe"/><path class="suuy49b0w wm-shine"/><path class="fm0py_zxv wm-k"/><path class="a2zlrsa9y wm-a"/><path class="rh9qoibkn wm-deco"/></g>`,
		"fallback": "withicons-kawaii:handshake",
	});
}

export default Component;
