import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/j/juq0cxezp.css';
import '../../css/l/lxjllswkk.css';
import '../../css/f/f22o3bcfn.css';
import '../../css/v/vrkq9whdl.css';
import '../../css/n/nz5bgwbfh.css';
import '../../css/x/xfwbgiquy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="juq0cxezp wm-deco"/><path class="lxjllswkk wm-deco"/><path class="f22o3bcfn wm-deco"/><path class="vrkq9whdl wm-k"/><path class="nz5bgwbfh wm-a"/><path class="wm-k xfwbgiquy"/></g>`,
		"fallback": "withicons:flower-2-blueprint",
	});
}

export default Component;
