import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v1uwnd_qj.css';
import '../../css/h/hekculb5u.css';
import '../../css/i/ihep8rbnb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="v1uwnd_qj"/><path class="hekculb5u"/><path class="ihep8rbnb"/></g>`,
		"fallback": "kubai-line:chart-line-down",
	});
}

export default Component;
