import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/s63-9j8-e.css';
import '../../css/a/ak4wbei9h.css';
import '../../css/f/ftpb55bxl.css';
import '../../css/o/oolcwj7vz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="s63-9j8-e"/><path class="ak4wbei9h"/><path class="ftpb55bxl"/><path class="oolcwj7vz"/></g>`,
		"fallback": "kubai-line:antenna",
	});
}

export default Component;
