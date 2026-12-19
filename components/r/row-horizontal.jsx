import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j-qrae1vi.css';
import '../../css/l/l3zj87bnu.css';
import '../../css/h/hrz884biw.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/k/k18eveboq.css';
import '../../css/y/yptuw06_e.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGu1cU2dSs" x1="0" x2="0" y1="0" y2="1"><stop class="j-qrae1vi"/><stop offset="1" class="l3zj87bnu"/></linearGradient><linearGradient id="SVGdLL6YbQL" x1="0" x2="0" y1="0" y2="1"><stop class="l3zj87bnu"/><stop offset="1" class="hrz884biw"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGk04DRbzx"><use href="#SVGIplmRbHc"/></clipPath><clipPath id="SVGbMiYUd5s"><use href="#SVGx9tUmc1M"/></clipPath><path id="SVGIplmRbHc" class="k18eveboq"/><path id="SVGx9tUmc1M" class="yptuw06_e"/></defs><g class="fmi-body"><use href="#SVGIplmRbHc" transform="translate(0 .9)" class="lo4rgt76b"/><use fill="url(#SVGu1cU2dSs)" href="#SVGIplmRbHc"/><g clip-path="url(#SVGk04DRbzx)"><use stroke="url(#SVGVEkIfdet)" href="#SVGIplmRbHc" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGx9tUmc1M" transform="translate(0 .9)" class="lo4rgt76b"/><use fill="url(#SVGdLL6YbQL)" href="#SVGx9tUmc1M"/><g clip-path="url(#SVGbMiYUd5s)"><use stroke="url(#SVGVEkIfdet)" href="#SVGx9tUmc1M" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:row-horizontal",
	});
}

export default Component;
