import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/ca_imwb0o.css';
import '../../css/g/gmree8qqv.css';
import '../../css/v/v9fjkg1lj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ca_imwb0o"/><path class="gmree8qqv"/><path class="v9fjkg1lj"/></g>`,
		"fallback": "kubai-line:waves",
	});
}

export default Component;
