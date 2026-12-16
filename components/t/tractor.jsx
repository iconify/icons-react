import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jtr85ccvy.css';
import '../../css/d/dg3n11bei.css';
import '../../css/g/gpdw777rw.css';
import '../../css/p/p78lt45qr.css';
import '../../css/i/i1gsfdcxi.css';
import '../../css/p/pbflgnbzv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jtr85ccvy wm-k"/><rect class="dg3n11bei wm-k"/><path class="gpdw777rw wm-k"/><circle class="p78lt45qr wm-k"/><circle class="i1gsfdcxi wm-k"/><circle class="pbflgnbzv wm-k"/></g>`,
		"fallback": "withicons:tractor",
	});
}

export default Component;
