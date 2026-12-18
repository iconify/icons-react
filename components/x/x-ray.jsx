import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/htm9gf6af.css';
import '../../css/j/j-heh34pv.css';
import '../../css/o/o9x7djb3a.css';
import '../../css/t/ttustcckc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="htm9gf6af"/><path class="j-heh34pv"/><path class="o9x7djb3a"/><path class="ttustcckc"/></g>`,
		"fallback": "kubai-line:x-ray",
	});
}

export default Component;
