import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/ju7kytxam.css';
import '../../css/l/lxjqvib7q.css';
import '../../css/p/pyu_5m07w.css';
import '../../css/d/d4l7s105x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ju7kytxam"/><path class="lxjqvib7q"/><path class="pyu_5m07w"/><path class="d4l7s105x"/></g>`,
		"fallback": "kubai-line:replace-all",
	});
}

export default Component;
