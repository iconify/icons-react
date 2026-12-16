import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qc35yjb8h.css';
import '../../css/e/e2yiksi1e.css';
import '../../css/c/cj3msbc3h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qc35yjb8h wm-k"/><path class="e2yiksi1e wm-k"/><path class="cj3msbc3h wm-k"/>`,
		"fallback": "withicons-bauhaus:ladybug",
	});
}

export default Component;
