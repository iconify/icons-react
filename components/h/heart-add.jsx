import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jobli-buc.css';
import '../../css/z/zwvbygb2y.css';
import '../../css/z/za1bz6b9f.css';
import '../../css/b/b-2xqbcpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jobli-buc"/><path class="zwvbygb2y"/><path class="za1bz6b9f"/><path class="b-2xqbcpe"/></g>`,
		"fallback": "fmicon:heart-add",
	});
}

export default Component;
