import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j-qrae1vi.css';
import '../../css/l/l3zj87bnu.css';
import '../../css/h/hrz884biw.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/a/a2we3ztkf.css';
import '../../css/c/c82pkg_8m.css';
import '../../css/l/lo4rgt76b.css';
import '../../css/r/r7j9bcbay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGu1cU2dSs" x1="0" x2="0" y1="0" y2="1"><stop class="j-qrae1vi"/><stop offset="1" class="l3zj87bnu"/></linearGradient><linearGradient id="SVGdLL6YbQL" x1="0" x2="0" y1="0" y2="1"><stop class="l3zj87bnu"/><stop offset="1" class="hrz884biw"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGGirUzdrV"><use href="#SVG8yBGub8C"/></clipPath><clipPath id="SVGD6EZJkbw"><use href="#SVGIsCAteLi"/></clipPath><path id="SVG8yBGub8C" class="a2we3ztkf"/><path id="SVGIsCAteLi" class="c82pkg_8m"/></defs><g class="fmi-body"><use href="#SVG8yBGub8C" transform="translate(0 .9)" class="lo4rgt76b"/><use fill="url(#SVGu1cU2dSs)" href="#SVG8yBGub8C"/><g clip-path="url(#SVGGirUzdrV)"><use stroke="url(#SVGVEkIfdet)" href="#SVG8yBGub8C" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGIsCAteLi" transform="translate(0 .9)" class="lo4rgt76b"/><use fill="url(#SVGdLL6YbQL)" href="#SVGIsCAteLi"/><g clip-path="url(#SVGD6EZJkbw)"><use stroke="url(#SVGVEkIfdet)" href="#SVGIsCAteLi" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:mountain",
	});
}

export default Component;
