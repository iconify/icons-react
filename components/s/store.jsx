import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/j/jfxkanb9t.css';
import '../../css/d/dhzqi6b4w.css';
import '../../css/b/bmoq_bc5i.css';
import '../../css/a/ar8t_nb5r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="jfxkanb9t"/><path class="dhzqi6b4w"/><path class="bmoq_bc5i"/><path class="ar8t_nb5r"/></g>`,
		"fallback": "biskit:store",
	});
}

export default Component;
