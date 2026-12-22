import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jpo7_pb2a.css';
import '../../css/b/bs7m6tbzj.css';
import '../../css/c/c698zibbu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jpo7_pb2a"/><path class="bs7m6tbzj"/><path class="c698zibbu"/></g>`,
		"fallback": "kubai-line:sun-horizon",
	});
}

export default Component;
