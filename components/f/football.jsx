import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/ryo-rdbua.css';
import '../../css/b/b81_1epno.css';
import '../../css/s/shu3xdl9q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ryo-rdbua"/><path class="b81_1epno"/><circle class="shu3xdl9q"/></g>`,
		"fallback": "lucide:football",
	});
}

export default Component;
