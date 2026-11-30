import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ivg5p4boe.css';
import '../../css/i/iu65qjbfk.css';
import '../../css/s/sgayojyue.css';
import '../../css/t/t2ijmz30c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ivg5p4boe"/><path class="iu65qjbfk"/><path class="sgayojyue"/><path class="t2ijmz30c"/></g>`,
		"fallback": "kubai-line:bug",
	});
}

export default Component;
