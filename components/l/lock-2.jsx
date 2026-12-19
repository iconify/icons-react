import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fg4t7bcir.css';
import '../../css/k/k4k4exb0q.css';
import '../../css/g/gx8eoubpf.css';
import '../../css/k/k5onilbum.css';
import '../../css/p/pl4zu9_2x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fg4t7bcir"/><path class="k4k4exb0q"/><path class="gx8eoubpf"/><path class="k5onilbum"/><path class="pl4zu9_2x"/></g>`,
		"fallback": "fmicon:lock-2",
	});
}

export default Component;
