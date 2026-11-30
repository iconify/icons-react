import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qc-qo0m-p.css';
import '../../css/j/jkrwni91h.css';
import '../../css/k/kyegy4w7z.css';
import '../../css/z/zj7k2wm3l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qc-qo0m-p"/><path class="jkrwni91h"/><path class="kyegy4w7z"/><path class="qc-qo0m-p"/><path class="zj7k2wm3l"/></g>`,
		"fallback": "kineticons:house-wifi-duotone",
	});
}

export default Component;
