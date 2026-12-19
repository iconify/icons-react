import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j-qrae1vi.css';
import '../../css/l/l3zj87bnu.css';
import '../../css/h/hrz884biw.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/c/cb956rblw.css';
import '../../css/u/ugcr08b1k.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGu1cU2dSs" x1="0" x2="0" y1="0" y2="1"><stop class="j-qrae1vi"/><stop offset="1" class="l3zj87bnu"/></linearGradient><linearGradient id="SVGdLL6YbQL" x1="0" x2="0" y1="0" y2="1"><stop class="l3zj87bnu"/><stop offset="1" class="hrz884biw"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGLohVneIz"><use href="#SVGcbdqoeHA"/></clipPath><clipPath id="SVGrzQ4MdjC"><use href="#SVGbfgGAJnQ"/></clipPath><path id="SVGcbdqoeHA" class="cb956rblw"/><path id="SVGbfgGAJnQ" class="ugcr08b1k"/></defs><g class="fmi-accent"><use href="#SVGcbdqoeHA" transform="translate(0 .9)" class="lo4rgt76b"/><use fill="url(#SVGdLL6YbQL)" href="#SVGcbdqoeHA"/><g clip-path="url(#SVGLohVneIz)"><use stroke="url(#SVGVEkIfdet)" href="#SVGcbdqoeHA" class="r7j9bcbay"/></g></g><g class="fmi-body"><use href="#SVGbfgGAJnQ" transform="translate(0 .9)" class="lo4rgt76b"/><use fill="url(#SVGu1cU2dSs)" href="#SVGbfgGAJnQ"/><g clip-path="url(#SVGrzQ4MdjC)"><use stroke="url(#SVGVEkIfdet)" href="#SVGbfgGAJnQ" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:paypal",
	});
}

export default Component;
