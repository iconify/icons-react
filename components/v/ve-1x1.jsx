import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dknu93bls.css';
import '../../css/d/dr0k8bchp.css';
import '../../css/e/edgfipssn.css';
import '../../css/n/n93uzxbng.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dknu93bls"/><path class="dr0k8bchp"/><path class="edgfipssn"/><path class="n93uzxbng"/>`,
		"fallback": "flag:ve-1x1",
	});
}

export default Component;
