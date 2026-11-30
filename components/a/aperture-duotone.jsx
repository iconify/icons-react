import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n1xnc4fyw.css';
import '../../css/o/ollb8fb6u.css';
import '../../css/a/atidhrfcd.css';
import '../../css/p/p-grflbkv.css';
import '../../css/z/zlu4iuo9d.css';
import '../../css/u/u_f6zubpf.css';
import '../../css/s/sg-di8xdh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n1xnc4fyw"/><path class="n1xnc4fyw"/><path class="ollb8fb6u"/><path class="atidhrfcd"/><path class="p-grflbkv"/><path class="zlu4iuo9d"/><path class="u_f6zubpf"/><path class="sg-di8xdh"/></g>`,
		"fallback": "kineticons:aperture-duotone",
	});
}

export default Component;
