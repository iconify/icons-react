import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/axfbzpbyb.css';
import '../../css/e/errg03b7p.css';
import '../../css/d/dityuqjsr.css';
import '../../css/v/vmc8hmbvw.css';
import '../../css/h/h5ry4ubol.css';
import '../../css/s/s40d1phpd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="axfbzpbyb"/><path class="errg03b7p"/><path class="dityuqjsr"/><path class="vmc8hmbvw"/><path class="h5ry4ubol"/><path class="s40d1phpd"/></g>`,
		"fallback": "fmicon:watch-status-twotone",
	});
}

export default Component;
