import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s7v1wibpe.css';
import '../../css/b/b4laqw7tc.css';
import '../../css/g/g3-7d9hdw.css';
import '../../css/i/ihcl6hcog.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="s7v1wibpe"/><path class="b4laqw7tc"/><path class="g3-7d9hdw"/><path class="ihcl6hcog"/></g>`,
		"fallback": "kubai-line:file-pie-chart",
	});
}

export default Component;
