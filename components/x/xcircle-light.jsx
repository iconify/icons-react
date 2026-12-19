import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rwd8s8wiz.css';
import '../../css/n/n-f4u0bhb.css';
import '../../css/a/ajh5hhr6h.css';
import '../../css/l/lxonvoghw.css';
import '../../css/c/cggsdxx6r.css';
import '../../css/e/e8_w7g7_x.css';

const viewBox = {"width":64,"height":64};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<circle class="rwd8s8wiz"/><circle class="n-f4u0bhb"/><path class="ajh5hhr6h"/><circle class="lxonvoghw"/><circle class="cggsdxx6r"/><path class="e8_w7g7_x"/>`,
		"fallback": "thesvg-color:xcircle-light",
	});
}

export default Component;
