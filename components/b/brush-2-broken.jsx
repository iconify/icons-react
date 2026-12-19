import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nm628t75f.css';
import '../../css/k/kg6b9xb0e.css';
import '../../css/i/ivtp6weij.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nm628t75f"/><path class="kg6b9xb0e"/><path class="ivtp6weij"/></g>`,
		"fallback": "fmicon:brush-2-broken",
	});
}

export default Component;
