import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vv4ztnbxt.css';
import '../../css/g/glf_o-1uh.css';
import '../../css/x/x-_0a7yfg.css';
import '../../css/m/mqkdpt3im.css';
import '../../css/b/b0zwttk7i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vv4ztnbxt"/><path class="glf_o-1uh wm-a"/><path class="wm-a x-_0a7yfg"/><path class="mqkdpt3im"/><path class="b0zwttk7i wm-a"/></g>`,
		"fallback": "withicons:peach-duo",
	});
}

export default Component;
