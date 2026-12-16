import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/z/z1wpzhb8d.css';
import '../../css/v/v5z20j8ug.css';
import '../../css/b/b4_7u2lte.css';
import '../../css/z/zvgoskbhx.css';
import '../../css/g/g-lzwh67d.css';
import '../../css/w/w8uf58btr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="wm-deco z1wpzhb8d"/><path class="v5z20j8ug wm-deco"/><path class="b4_7u2lte wm-k"/><path class="wm-a zvgoskbhx"/><path class="g-lzwh67d wm-a"/><circle class="w8uf58btr wm-a"/></g>`,
		"fallback": "withicons:firecracker-blueprint",
	});
}

export default Component;
