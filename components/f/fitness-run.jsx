import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/loq9vnbcd.css';
import '../../css/f/f01scd0-o.css';
import '../../css/l/laxdzv83w.css';
import '../../css/g/gksprd_vm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="loq9vnbcd"/><path class="f01scd0-o"/><path class="laxdzv83w"/><path class="gksprd_vm"/>`,
		"fallback": "pikaicons:fitness-run",
	});
}

export default Component;
