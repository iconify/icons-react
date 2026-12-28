import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.c6n2u-d0b {
  fill: var(--svg-color--b59235, #b59235);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.eii63ilki {
  d: path("M11.2 11.07q0 .07.1.08a6 6 0 0 0 4.67-3V8.1c.39-2.64-4.58-4.33-4.76 2.96");
}

.fmuy58b7m {
  stop-color: var(--svg-color--f9c438, #f9c438);
}

.j_fez4b2z {
  fill: var(--svg-color--b59235, #b59235);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.lhzv84b_y {
  d: path("M8.74 10.95c3.33 1.17 5.7-.33 7.08-2.05c.05-.07.15-.03.14.06a10 10 0 0 1-.64 2.17c-1.5 3.33-5.5 4.95-7.87 4.87s-5.22-1.64-4.23-3.84c.86-1.94 2.05-2.44 5.52-1.21");
}

.q1r0vikvs {
  d: path("M7.27 5.05A6 6 0 0 0 .2 7.1c-.05.07-.15.03-.14-.06C.13 6.6.32 5.7.7 4.87C2.2 1.54 6.2-.08 8.57 0s5.22 1.64 4.23 3.84c-.87 1.94-2.05 2.45-5.53 1.21");
}

.s7h3_vu8c {
  d: path("M4.78 5q0-.08-.08-.09c-1.1.03-3.45.76-4.67 2.98l-.01.02C-.36 10.56 4.6 12.3 4.78 5");
}

.z7cobcc2d {
  stop-color: var(--svg-color--fc950b, #fc950b);
}
</style><path class="c6n2u-d0b"/><path class="j_fez4b2z"/><g transform="translate(10 10)scale(1.25)"><path fill="url(#SVGVCHCMccx)" class="q1r0vikvs"/><path fill="url(#SVG681cIe9e)" class="s7h3_vu8c"/><path fill="url(#SVGeQ1VBe3J)" class="lhzv84b_y"/><path fill="url(#SVGuLn3sdRu)" class="eii63ilki"/><defs><linearGradient id="SVGVCHCMccx" x1="0" x2="14" y1="8" y2="0" href="#SVG681cIe9e"><stop class="z7cobcc2d"/><stop offset=".59" class="fmuy58b7m"/></linearGradient><linearGradient id="SVG681cIe9e" x1="6" x2="0" y1="4" y2="10" gradientUnits="userSpaceOnUse"><stop class="z7cobcc2d"/><stop offset="1" class="fmuy58b7m"/></linearGradient><linearGradient id="SVGeQ1VBe3J" x1="17" x2="2" y1="10" y2="15" href="#SVG681cIe9e"><stop class="z7cobcc2d"/><stop offset=".61" class="fmuy58b7m"/></linearGradient><linearGradient id="SVGuLn3sdRu" x1="14" x2="13" y1="13" y2="2" href="#SVG681cIe9e"/></defs></g>`,
		"fallback": "vscode-icons:folder-type-vcpkg-opened",
	});
}

export default Component;
