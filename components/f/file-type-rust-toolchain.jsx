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
		"content": `<style>.c3ett0b1l {
  d: path("m14.48 10.67l-.21-.22l-1.9-1.93l-.22-.21a.5.5 0 0 0-.75 0l-2.33 2.33a.55.55 0 0 0 0 .78l.37.37c.43-.64 1.26-1.28.62-1.9c.64.65-.19 1.29-.62 1.9l1.96 1.96a.5.5 0 0 0 .37.16h.1l.23-.1q.04-.03.05-.06l2.33-2.33l.08-.1a.5.5 0 0 0-.08-.65");
}

.fvwbz7b_d {
  d: path("m12.74 8.28l1.88 1.88c2.17-1.45 3.37-.24 1.71-1.9c-1.15-1.16-2.6-.62-3.6.02");
}

.i9gyxt2sn {
  d: path("m10.46 14.26l.4-.4l-1.47-1.48h-.13l.02-.13l-.3-.3l-.4.4l-.24-.2a.55.55 0 0 0-.77 0l-.1.1a.55.55 0 0 0 0 .78l2.32 2.33a.55.55 0 0 0 .78 0l.1-.1a.55.55 0 0 0 0-.78z");
}

.itqrcwb-r {
  d: path("m18.56 15.33l1.2-1.2a3.5 3.5 0 0 0 2.7-.06a.34.34 0 0 0 .11-.53l-2.14-2.15a.64.64 0 0 1 0-.94l2.15-2.14a.33.33 0 0 0-.1-.54a3.47 3.47 0 0 0-4.7 4.37l-1.23 1.24z");
}

.jfed5ub3o {
  stop-color: var(--svg-color--867162, #867162);
}

.kmvjfci_z {
  d: path("M9.23 12.38h.13l-.1-.1z");
}

.nbkkoz1gc {
  d: path("M9.8 17.85L11.93 20a.64.64 0 0 1 0 .94l-2.15 2.14a.33.33 0 0 0 .1.54a3.46 3.46 0 0 0 4.7-4.35l1.34-1.34l-1.98-1.98l-1.32 1.31a3.6 3.6 0 0 0-2.73.06a.34.34 0 0 0-.1.53");
}

.ra5ksubea {
  d: path("m23.49 9.38l-1.8 1.8a.4.4 0 0 0 0 .5l1.37 1.37a.36.36 0 0 0 .54-.02a3.5 3.5 0 0 0 .45-3.54a.36.36 0 0 0-.56-.1");
}

.rw1y23b0q {
  stop-color: var(--svg-color--7e7c7a, #7e7c7a);
}

.rz75sxppq {
  d: path("m16.25 13.64l-1.66-1.66l-1.98 2l9.75 9.74a.5.5 0 0 0 .65 0l1.36-1.36a.4.4 0 0 0 0-.65l-6.11-6.1z");
}

.s_3rzeb_p {
  d: path("M15.99 4.49a.8.8 0 0 1 .8.83c0 1.1-1.65 1.1-1.65 0a.8.8 0 0 1 .85-.83m1.9 1.36a10.3 10.3 0 0 1 7.03 5.02l-1 2.22a.76.76 0 0 0 .38 1l1.9.82c.06.6 0 1.77 0 1.77a10.4 10.4 0 0 1-1.98 5.34a14 14 0 0 1-.9 1.1l-1.78-.38a.8.8 0 0 0-.9.6l-.44 1.95a10.2 10.2 0 0 1-8.55-.05l-.43-1.96a.8.8 0 0 0-.9-.6l-1.72.38c-.33-.32-.89-1.04-.89-1.04a10 10 0 0 1-1.6-3.27s-.12-.4-.17-.6l-.05-.2a6 6 0 0 1-.1-.73q-.05-.14-.06-.35c-.03-.2-.06-.83-.06-.94v-.35l.03-.4l.03-.35l1.8-.8A.75.75 0 0 0 7.88 13l-.91-2.06a10 10 0 0 1 1.31-1.85s.24-.27.32-.35q.23-.24.51-.48l.06-.06A10 10 0 0 1 14 5.84l1.29 1.34a.76.76 0 0 0 1.07.03zM6.05 12a1 1 0 0 1 .43.14a.83.83 0 0 1-.5 1.53a.83.83 0 0 1-.79-.83a.84.84 0 0 1 .86-.83m19.86.03a.8.8 0 0 1 .8.83c0 1.1-1.66 1.1-1.66 0a.86.86 0 0 1 .86-.83M9.8 23.75a.8.8 0 0 1 .8.83c0 1.1-1.67 1.1-1.67 0a.86.86 0 0 1 .86-.83m12.36.03a.8.8 0 0 1 .8.83c0 1.1-1.66 1.1-1.66 0a.84.84 0 0 1 .86-.83M16 3.31a12.69 12.69 0 1 0 0 25.38a12.69 12.69 0 1 0 0-25.38");
}

.smn1izbfd {
  d: path("m28.13 14.66l.48-.05l.99-.94a.4.4 0 0 0-.02-.6L29.5 13l-1.29-.49l-.47.14z");
}

.ua0yixyyu {
  stop-color: var(--svg-color--7d7d7d, #7d7d7d);
}

.v_-03ifmw {
  stop-color: var(--svg-color--a04f12, #a04f12);
}

.z91bbhbat {
  d: path("M8.77 18.36a3.5 3.5 0 0 0-.45 3.54a.36.36 0 0 0 .59.1l1.8-1.79a.4.4 0 0 0 0-.5l-1.37-1.37a.4.4 0 0 0-.57.02");
}
</style><defs><radialGradient id="SVGIEY1JcTG" cx="19.61" cy="11.4" r="3.53" gradientUnits="userSpaceOnUse"><stop class="ua0yixyyu"/><stop offset=".27" class="rw1y23b0q"/><stop offset=".61" class="jfed5ub3o"/><stop offset="1" class="v_-03ifmw"/></radialGradient><radialGradient id="SVGYApSbbBu" cx="18.56" cy="17.92" r="5.95" href="#SVGIEY1JcTG"/><radialGradient id="SVGKLJjyc3G" cx="22.97" cy="11.23" r="1.68" href="#SVGIEY1JcTG"/><radialGradient id="SVG5Ezomdhw" cx="12.81" cy="19.94" r="3.58" href="#SVGIEY1JcTG"/><radialGradient id="SVGRVPGNVtc" cx="9.41" cy="20.18" r="1.69" href="#SVGIEY1JcTG"/><radialGradient id="SVG61flgcPu" cx="9.29" cy="12.32" r=".07" href="#SVGIEY1JcTG"/><radialGradient id="SVGO87yXcti" cx="9.08" cy="13.74" r="1.78" href="#SVGIEY1JcTG"/><radialGradient id="SVGOvGXhN3U" cx="14.93" cy="8.87" r="1.79" href="#SVGIEY1JcTG"/><radialGradient id="SVGWE0UVcxR" cx="11.78" cy="11.03" r="2.88" href="#SVGIEY1JcTG"/><radialGradient id="SVGAWV22P7z" cx="16" cy="16" r="14" href="#SVGIEY1JcTG"/></defs><path fill="url(#SVGIEY1JcTG)" class="itqrcwb-r"/><path fill="url(#SVGYApSbbBu)" class="rz75sxppq"/><path fill="url(#SVGKLJjyc3G)" class="ra5ksubea"/><path fill="url(#SVG5Ezomdhw)" class="nbkkoz1gc"/><path fill="url(#SVGRVPGNVtc)" class="z91bbhbat"/><path fill="url(#SVG61flgcPu)" class="kmvjfci_z"/><path fill="url(#SVGO87yXcti)" class="i9gyxt2sn"/><path fill="url(#SVGOvGXhN3U)" class="fvwbz7b_d"/><path fill="url(#SVGWE0UVcxR)" class="c3ett0b1l"/><path fill="url(#SVGAWV22P7z)" class="s_3rzeb_p"/><g fill="url(#SVGAWV22P7z)"><g id="SVGWbC4QcqM"><g id="SVG1AhCYcAJ"><g id="SVGGzP9FduG"><g id="SVGG1YiAbFb"><path id="SVGA1JHnc2m" class="smn1izbfd"/><use href="#SVGA1JHnc2m" transform="rotate(11.25 16 16)"/></g><use href="#SVGG1YiAbFb" transform="rotate(22.5 16 16)"/></g><use href="#SVGGzP9FduG" transform="rotate(45 16 16)"/></g><use href="#SVG1AhCYcAJ" transform="rotate(90 16 16)"/></g><use href="#SVGWbC4QcqM" transform="rotate(180 16 16)"/></g>`,
		"fallback": "vscode-icons:file-type-rust-toolchain",
	});
}

export default Component;
