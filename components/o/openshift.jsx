import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r0utfzj8c.css';
import '../../css/r/rkg4wzbwx.css';
import '../../css/m/m4hs_n3yj.css';
import '../../css/p/pozl01zku.css';
import '../../css/n/n2wyo1bkm.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r0utfzj8c"/><path class="rkg4wzbwx"/><path class="m4hs_n3yj"/><path class="pozl01zku"/><path class="n2wyo1bkm"/>`,
		"fallback": "devicon:openshift",
	});
}

export default Component;
