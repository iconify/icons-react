import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/ttg452bci.css';
import '../../css/g/gokxx7vpb.css';
import '../../css/m/m8pt0ybxd.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ttg452bci"/><path class="gokxx7vpb"/><path class="m8pt0ybxd"/></g>`,
		"fallback": "kubai-duotone:text-cursor",
	});
}

export default Component;
