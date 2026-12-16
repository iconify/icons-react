import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i6dw6xb_y.css';
import '../../css/y/y5lppi36m.css';
import '../../css/c/csb3isb8f.css';
import '../../css/u/uhj630s1e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i6dw6xb_y wm-k"/><path class="wm-k y5lppi36m"/><path class="csb3isb8f wm-a"/><path class="uhj630s1e wm-a"/>`,
		"fallback": "withicons-bauhaus:gift-stack",
	});
}

export default Component;
