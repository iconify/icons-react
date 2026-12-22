import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gjefs2hqb.css';
import '../../css/z/znpgwybfl.css';
import '../../css/i/if8ng99nn.css';
import '../../css/z/zs-2lkbcj.css';
import '../../css/d/d3e-ehh8h.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gjefs2hqb"/><path class="znpgwybfl"/><path class="if8ng99nn"/><path class="zs-2lkbcj"/><path class="d3e-ehh8h"/>`,
		"fallback": "devicon:crio",
	});
}

export default Component;
