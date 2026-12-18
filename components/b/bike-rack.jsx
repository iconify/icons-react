import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dyjvp4bhq.css';
import '../../css/i/ipy-_yp3z.css';
import '../../css/k/k9ph4l_nb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="dyjvp4bhq"/><circle class="ipy-_yp3z"/><path class="k9ph4l_nb"/></g>`,
		"fallback": "nodo:bike-rack",
	});
}

export default Component;
