import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bmc3-vb6f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bmc3-vb6f"/>`,
		"fallback": "qingicon:bastion-host",
	});
}

export default Component;
