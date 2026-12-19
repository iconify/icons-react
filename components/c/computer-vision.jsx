import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrpf_dbzw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nrpf_dbzw"/>`,
		"fallback": "qingicon:computer-vision",
	});
}

export default Component;
