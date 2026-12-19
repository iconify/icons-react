import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b-2g2_bvn.css';
import '../../css/f/fqbkhkb1e.css';
import '../../css/h/hfrwwx6uc.css';
import '../../css/v/valv6157x.css';
import '../../css/h/hwdkthbvd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b-2g2_bvn"/><path class="b-2g2_bvn"/><path class="b-2g2_bvn"/><path class="fqbkhkb1e"/><path class="hfrwwx6uc"/><path class="valv6157x"/><path class="hwdkthbvd"/></g>`,
		"fallback": "fmicon:chart-success-twotone",
	});
}

export default Component;
