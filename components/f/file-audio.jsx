import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k9uuk5biv.css';
import '../../css/h/hd1rqe8hf.css';
import '../../css/k/kmyvh8bws.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="k9uuk5biv"/><path class="hd1rqe8hf"/><path class="kmyvh8bws"/></g>`,
		"fallback": "kubai-duotone:file-audio",
	});
}

export default Component;
