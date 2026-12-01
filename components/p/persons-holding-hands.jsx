import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a7joytavx.css';
import '../../css/h/heybjfbms.css';
import '../../css/z/za2wbbz4v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="a7joytavx"/><circle class="heybjfbms"/><circle class="za2wbbz4v"/></g>`,
		"fallback": "lucide:persons-holding-hands",
	});
}

export default Component;
