import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/z017t-b1z.css';
import '../../css/o/od264sftp.css';
import '../../css/h/hrtywvfbs.css';
import '../../css/y/yj7q2l_xi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="z017t-b1z"/><path class="od264sftp"/><path class="hrtywvfbs"/><path class="yj7q2l_xi"/></g>`,
		"fallback": "lucide-extended:trash-leaf-duotone",
	});
}

export default Component;
