import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q48a9zb_v.css';
import '../../css/o/oa__5fbpa.css';
import '../../css/o/oyf2v6b9f.css';

const viewBox = {"width":301,"height":28};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q48a9zb_v"/><path class="oa__5fbpa"/><path class="oyf2v6b9f"/>`,
		"fallback": "thesvg-color:the-wall-street-journal",
	});
}

export default Component;
